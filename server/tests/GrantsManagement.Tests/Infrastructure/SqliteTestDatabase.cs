using GrantsManagement.Infrastructure.Persistence;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace GrantsManagement.Tests.Infrastructure;

/// <summary>
/// A real SQLite database in memory, so tests exercise the same provider, indexes and conversions as production.
/// The connection is held open because an in-memory SQLite database is dropped when its last connection closes.
/// </summary>
internal sealed class SqliteTestDatabase : IDisposable
{
    private readonly SqliteConnection _connection;

    public SqliteTestDatabase()
    {
        _connection = new SqliteConnection("DataSource=:memory:");
        _connection.Open();

        var options = new DbContextOptionsBuilder<GrantsDbContext>().UseSqlite(_connection).Options;
        DbContext = new GrantsDbContext(options);
        DbContext.Database.EnsureCreated();
    }

    public GrantsDbContext DbContext { get; }

    public void Dispose()
    {
        DbContext.Dispose();
        _connection.Dispose();
    }
}
