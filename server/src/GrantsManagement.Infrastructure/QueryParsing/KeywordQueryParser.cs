using System.Diagnostics.CodeAnalysis;
using System.Text.RegularExpressions;
using GrantsManagement.Application.Abstractions;
using GrantsManagement.Application.Domain;

namespace GrantsManagement.Infrastructure.QueryParsing;

/// <summary>
/// Rule-based Hebrew parser: matches known words and phrases, after stripping the one-letter
/// prefixes Hebrew attaches to words (e.g. "לעמותות", "שאושרו", "בספורט").
/// </summary>
public sealed partial class KeywordQueryParser : IQueryParser
{
    private const string HebrewPrefixLetters = "הובלשמ";
    private const int MaxPrefixLength = 3;
    private const int MinYear = 2000;
    private const int MaxYear = 2100;

    private static readonly (string[] Terms, Func<GrantSearchFilters, GrantSearchFilters> Apply)[] Rules =
    [
        (["עמותה", "עמותות"], f => f with { OrganizationType = OrganizationType.NonProfit }),
        (["רשות מקומית", "רשויות מקומיות", "עירייה", "עיריות"], f => f with { OrganizationType = OrganizationType.LocalAuthority }),
        (["אגודה", "אגודות"], f => f with { OrganizationType = OrganizationType.Association }),
        (["מוסד תרבות", "מוסדות תרבות"], f => f with { OrganizationType = OrganizationType.CulturalInstitution }),

        (["תרבות"], f => f with { Domain = SupportDomain.Culture }),
        (["ספורט"], f => f with { Domain = SupportDomain.Sports }),
        (["מוזיאון", "מוזיאונים"], f => f with { Domain = SupportDomain.Museums }),
        (["ספרייה", "ספריה", "ספריות"], f => f with { Domain = SupportDomain.Libraries }),

        (["הוגשה", "הוגשו", "הגשה", "שהוגשו"], f => f with { Status = RequestStatus.Submitted }),
        (["בדיקה", "בבדיקה", "נבדקות", "נבדקת"], f => f with { Status = RequestStatus.UnderReview }),
        (["אושרה", "אושרו", "מאושרת", "מאושרות"], f => f with { Status = RequestStatus.Approved }),
        (["נדחתה", "נדחו", "דחויה", "דחויות"], f => f with { Status = RequestStatus.Rejected }),
    ];

    private static readonly Dictionary<string, Func<GrantSearchFilters, GrantSearchFilters>> Vocabulary =
        Rules.SelectMany(rule => rule.Terms.Select(term => (term, rule.Apply)))
             .ToDictionary(entry => entry.term, entry => entry.Apply);

    private static readonly int MaxPhraseWordCount = Vocabulary.Keys.Max(term => term.Split(' ').Length);

    public Task<GrantSearchFilters> ParseAsync(string text, CancellationToken cancellationToken = default)
    {
        var words = WordPattern().Matches(text).Select(match => match.Value).ToArray();
        var filters = new GrantSearchFilters();

        var position = 0;
        while (position < words.Length)
        {
            if (TryMatchAt(words, position, out var matchedWordCount, out var apply))
            {
                filters = apply(filters);
                position += matchedWordCount;
            }
            else
            {
                position++;
            }
        }

        return Task.FromResult(filters);
    }

    /// <summary>
    /// Tries the longest phrase first, so "מוסד תרבות" is read as an organization type
    /// and its "תרבות" is not matched again as the Culture domain.
    /// </summary>
    private static bool TryMatchAt(
        string[] words,
        int position,
        out int matchedWordCount,
        [NotNullWhen(true)] out Func<GrantSearchFilters, GrantSearchFilters>? apply)
    {
        for (matchedWordCount = Math.Min(MaxPhraseWordCount, words.Length - position); matchedWordCount >= 1; matchedWordCount--)
        {
            var followingWords = words.Skip(position + 1).Take(matchedWordCount - 1);

            foreach (var firstWord in WithoutPrefixes(words[position]))
            {
                var phrase = string.Join(' ', followingWords.Prepend(firstWord));

                if (Vocabulary.TryGetValue(phrase, out apply))
                {
                    return true;
                }

                if (matchedWordCount == 1 && TryParseYear(phrase, out var year))
                {
                    apply = filters => filters with { Year = year };
                    return true;
                }
            }
        }

        apply = null;
        return false;
    }

    /// <summary>Yields the word itself, then the word with each additional leading prefix letter removed.</summary>
    private static IEnumerable<string> WithoutPrefixes(string word)
    {
        yield return word;

        for (var prefixLength = 1; prefixLength <= MaxPrefixLength && prefixLength < word.Length; prefixLength++)
        {
            if (!HebrewPrefixLetters.Contains(word[prefixLength - 1]))
            {
                yield break;
            }

            yield return word[prefixLength..];
        }
    }

    private static bool TryParseYear(string word, out int year) =>
        int.TryParse(word, out year) && year is >= MinYear and <= MaxYear;

    [GeneratedRegex(@"[\p{L}\p{N}]+")]
    private static partial Regex WordPattern();
}
