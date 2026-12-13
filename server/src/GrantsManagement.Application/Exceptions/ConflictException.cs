namespace GrantsManagement.Application.Exceptions;

public sealed class ConflictException(string message) : Exception(message);
