using ITCompanyPro.Domain.Entities;

namespace ITCompanyPro.Application.Interfaces;

public interface ITokenService
{
    (string Token, DateTime ExpiresAt) GenerateToken(User user);
}
