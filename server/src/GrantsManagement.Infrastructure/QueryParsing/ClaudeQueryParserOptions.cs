namespace GrantsManagement.Infrastructure.QueryParsing;

public sealed class ClaudeQueryParserOptions
{
    public const string SectionName = "QueryParser:Claude";

    public string Model { get; init; } = "claude-opus-5-5";

    /// <summary>Upper bound for the whole response, including the model's thinking, not just the JSON answer.</summary>
    public int MaxTokens { get; init; } = 4096;
}
