using ITCompanyPro.Application.DTOs.Auth;
using ITCompanyPro.Application.Interfaces;
using ITCompanyPro.Domain.Entities;

namespace ITCompanyPro.Application.Services;

public class AuthService : IAuthService
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly ITokenService _tokenService;

    // Default role for public self-registration. Admin users are seeded
    // separately (see AppDbContext seed data) and are never created via
    // this public endpoint.
    private const int DefaultUserRoleId = 2;

    public AuthService(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        ITokenService tokenService)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _tokenService = tokenService;
    }

    public async Task<AuthResponseDto> RegisterAsync(RegisterDto dto)
    {
        if (await _userRepository.EmailExistsAsync(dto.Email))
        {
            throw new InvalidOperationException("An account with this email already exists.");
        }

        var user = new User
        {
            FullName = dto.FullName,
            Email = dto.Email.Trim().ToLowerInvariant(),
            PasswordHash = _passwordHasher.Hash(dto.Password),
            RoleId = DefaultUserRoleId
        };

        var created = await _userRepository.AddAsync(user);

        // Reload with Role navigation populated for token/claims generation.
        var withRole = await _userRepository.GetByIdAsync(created.Id) ?? created;

        var (token, expiresAt) = _tokenService.GenerateToken(withRole);

        return new AuthResponseDto
        {
            Token = token,
            FullName = withRole.FullName,
            Email = withRole.Email,
            Role = withRole.Role?.Name ?? "User",
            ExpiresAt = expiresAt
        };
    }

    public async Task<AuthResponseDto?> LoginAsync(LoginDto dto)
    {
        var user = await _userRepository.GetByEmailAsync(dto.Email.Trim().ToLowerInvariant());
        if (user is null)
        {
            return null;
        }

        if (!_passwordHasher.Verify(dto.Password, user.PasswordHash))
        {
            return null;
        }

        var (token, expiresAt) = _tokenService.GenerateToken(user);

        return new AuthResponseDto
        {
            Token = token,
            FullName = user.FullName,
            Email = user.Email,
            Role = user.Role?.Name ?? "User",
            ExpiresAt = expiresAt
        };
    }
}
