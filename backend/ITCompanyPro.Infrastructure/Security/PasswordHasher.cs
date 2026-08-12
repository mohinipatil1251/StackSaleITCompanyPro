using ITCompanyPro.Application.Interfaces;

namespace ITCompanyPro.Infrastructure.Security;

// Wraps BCrypt.Net-Next. Passwords are NEVER stored as plain text —
// only this generated hash is persisted to the database.
public class PasswordHasher : IPasswordHasher
{
    public string Hash(string plainPassword) =>
        BCrypt.Net.BCrypt.HashPassword(plainPassword, workFactor: 12);

    public bool Verify(string plainPassword, string hash) =>
        BCrypt.Net.BCrypt.Verify(plainPassword, hash);
}
