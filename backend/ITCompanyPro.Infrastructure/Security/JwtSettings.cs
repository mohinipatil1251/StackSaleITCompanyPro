namespace ITCompanyPro.Infrastructure.Security;

// Bound from configuration section "Jwt". Values come from
// appsettings.Development.json locally, or environment variables
// (Jwt__Key, Jwt__Issuer, Jwt__Audience) in production. Never hard-coded.
public class JwtSettings
{
    public string Key { get; set; } = string.Empty;
    public string Issuer { get; set; } = string.Empty;
    public string Audience { get; set; } = string.Empty;
    public int ExpiryMinutes { get; set; } = 120;
}
