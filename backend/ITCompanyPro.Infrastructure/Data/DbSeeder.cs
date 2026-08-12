using ITCompanyPro.Application.Interfaces;
using ITCompanyPro.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace ITCompanyPro.Infrastructure.Data;

// Runs once at startup (see Program.cs). Creates a default Admin user
// ONLY if none exists yet, using credentials from configuration
// (Admin:Email / Admin:Password) — never hard-coded in source.
public static class DbSeeder
{
    public static async Task SeedAsync(AppDbContext context, IPasswordHasher hasher, IConfiguration config)
    {
        await context.Database.MigrateAsync();

        var adminRoleId = await context.Roles
            .Where(r => r.Name == "Admin")
            .Select(r => r.Id)
            .FirstOrDefaultAsync();

        if (adminRoleId == 0)
        {
            // Roles table seed (from OnModelCreating HasData) hasn't been applied somehow — bail out safely.
            return;
        }

        var adminExists = await context.Users.AnyAsync(u => u.RoleId == adminRoleId);
        if (adminExists)
        {
            return;
        }

        var adminEmail = config["Admin:Email"];
        var adminPassword = config["Admin:Password"];

        if (string.IsNullOrWhiteSpace(adminEmail) || string.IsNullOrWhiteSpace(adminPassword))
        {
            // No admin credentials configured (e.g. fresh clone without appsettings.Development.json
            // secrets set up yet) — skip seeding rather than fail startup.
            return;
        }

        context.Users.Add(new User
        {
            FullName = "Administrator",
            Email = adminEmail.Trim().ToLowerInvariant(),
            PasswordHash = hasher.Hash(adminPassword),
            RoleId = adminRoleId
        });

        await context.SaveChangesAsync();
    }
}
