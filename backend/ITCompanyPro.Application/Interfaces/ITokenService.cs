using StackSale.Domain.Entities;

namespace StackSale.Application.Interfaces;

public interface ITokenService
{
    (string Token, DateTime ExpiresAt) GenerateToken(User user);
}
