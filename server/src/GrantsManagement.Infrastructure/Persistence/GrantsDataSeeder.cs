using GrantsManagement.Application.Domain;

namespace GrantsManagement.Infrastructure.Persistence;

internal static class GrantsDataSeeder
{
    // A fixed seed gives every new database the same data, so demos and manual checks are repeatable.
    private const int RandomSeed = 20250101;
    private const int RequestsPerYear = 20;
    private static readonly int[] Years = [2023, 2024, 2025];

    // Interleaved by type, so any run of four consecutive requests covers every organization type.
    private static readonly (string Name, OrganizationType Type)[] Organizations =
    [
        ("עמותת אור לקהילה", OrganizationType.NonProfit),
        ("עיריית נווה הדר", OrganizationType.LocalAuthority),
        ("אגודת הספורט הדרור", OrganizationType.Association),
        ("בית התרבות נוף הים", OrganizationType.CulturalInstitution),
        ("עמותת צעדים קדימה", OrganizationType.NonProfit),
        ("המועצה האזורית עמק השקד", OrganizationType.LocalAuthority),
        ("אגודת השחמט רמת הנוף", OrganizationType.Association),
        ("מרכז המוזיקה הצפוני", OrganizationType.CulturalInstitution),
        ("עמותת גשר לתרבות", OrganizationType.NonProfit),
        ("עיריית גבעת האלה", OrganizationType.LocalAuthority),
        ("אגודת הכדורסל עמק הזית", OrganizationType.Association),
        ("הספרייה העירונית קריית הדקל", OrganizationType.CulturalInstitution),
        ("עמותת כנפיים לנוער", OrganizationType.NonProfit),
        ("המועצה המקומית כפר הדקל", OrganizationType.LocalAuthority),
        ("אגודת האתלטיקה חוף התכלת", OrganizationType.Association),
        ("מוזיאון המורשת מצפה ירוק", OrganizationType.CulturalInstitution),
    ];

    public static IReadOnlyList<GrantRequest> CreateGrantRequests()
    {
        var random = new Random(RandomSeed);
        return Years
            .SelectMany(year => Enumerable.Range(1, RequestsPerYear).Select(sequence => CreateGrantRequest(random, year, sequence)))
            .ToList();
    }

    private static GrantRequest CreateGrantRequest(Random random, int year, int sequence)
    {
        var organization = Organizations[(sequence - 1) % Organizations.Length];

        return new GrantRequest
        {
            RequestNumber = $"{year}-{sequence:D4}",
            OrganizationName = organization.Name,
            OrganizationType = organization.Type,
            Domain = PickRandom<SupportDomain>(random),
            Status = PickRandom<RequestStatus>(random),
            Year = year,
            RequestedAmount = random.Next(10, 501) * 1_000m,
        };
    }

    private static TEnum PickRandom<TEnum>(Random random) where TEnum : struct, Enum
    {
        var values = Enum.GetValues<TEnum>();
        return values[random.Next(values.Length)];
    }
}
