namespace GameShelf.Api.Exceptions;

// A business rule failed on one or more fields (becomes HTTP 400).
public class ValidationFailedException : Exception
{
    public IReadOnlyDictionary<string, string[]> Errors { get; }

    public ValidationFailedException(string field, string message)
        : this(new Dictionary<string, string[]> { [field] = [message] }) { }

    public ValidationFailedException(IReadOnlyDictionary<string, string[]> errors)
        : base("Een of meer velden zijn ongeldig.")
    {
        Errors = errors;
    }
}

// Login failed: unknown user or wrong password (becomes HTTP 401).
// Both cases get the same message on purpose, so nobody can probe which e-mail addresses exist.
public class UnauthorizedException : Exception
{
    public UnauthorizedException(string message) : base(message) { }
}

// Logged in, but not allowed to do this to this resource, e.g. not the owner (becomes HTTP 403).
public class ForbiddenException : Exception
{
    public ForbiddenException(string message) : base(message) { }
}

// The request is valid but clashes with existing data (becomes HTTP 409).
public class ConflictException : Exception
{
    public string Field { get; }

    public ConflictException(string field, string message) : base(message)
    {
        Field = field;
    }
}
