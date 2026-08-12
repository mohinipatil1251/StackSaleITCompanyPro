using ITCompanyPro.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace ITCompanyPro.Infrastructure.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Role> Roles => Set<Role>();
    public DbSet<User> Users => Set<User>();
    public DbSet<ServiceItem> ServiceItems => Set<ServiceItem>();
    public DbSet<PortfolioProject> PortfolioProjects => Set<PortfolioProject>();
    public DbSet<JobPosting> JobPostings => Set<JobPosting>();
    public DbSet<JobApplication> JobApplications => Set<JobApplication>();
    public DbSet<ContactMessage> ContactMessages => Set<ContactMessage>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // ===== Role =====
        modelBuilder.Entity<Role>(entity =>
        {
            entity.HasKey(r => r.Id);
            entity.Property(r => r.Name).IsRequired().HasMaxLength(50);
            entity.HasIndex(r => r.Name).IsUnique();
        });

        // ===== User =====
        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(u => u.Id);
            entity.Property(u => u.FullName).IsRequired().HasMaxLength(150);
            entity.Property(u => u.Email).IsRequired().HasMaxLength(200);
            entity.HasIndex(u => u.Email).IsUnique();
            entity.Property(u => u.PasswordHash).IsRequired();

            entity.HasOne(u => u.Role)
                  .WithMany(r => r.Users)
                  .HasForeignKey(u => u.RoleId)
                  .OnDelete(DeleteBehavior.Restrict);
        });

        // ===== ServiceItem =====
        modelBuilder.Entity<ServiceItem>(entity =>
        {
            entity.HasKey(s => s.Id);
            entity.Property(s => s.Title).IsRequired().HasMaxLength(150);
            entity.Property(s => s.Description).IsRequired();
        });

        // ===== PortfolioProject =====
        modelBuilder.Entity<PortfolioProject>(entity =>
        {
            entity.HasKey(p => p.Id);
            entity.Property(p => p.Title).IsRequired().HasMaxLength(150);
            entity.Property(p => p.Description).IsRequired();
        });

        // ===== JobPosting =====
        modelBuilder.Entity<JobPosting>(entity =>
        {
            entity.HasKey(j => j.Id);
            entity.Property(j => j.Title).IsRequired().HasMaxLength(150);
            entity.Property(j => j.Department).IsRequired().HasMaxLength(100);
            entity.Property(j => j.Location).IsRequired().HasMaxLength(100);
            entity.Property(j => j.Description).IsRequired();
        });

        // ===== JobApplication =====
        modelBuilder.Entity<JobApplication>(entity =>
        {
            entity.HasKey(a => a.Id);
            entity.Property(a => a.ApplicantName).IsRequired().HasMaxLength(150);
            entity.Property(a => a.Email).IsRequired().HasMaxLength(200);
            entity.Property(a => a.Phone).IsRequired().HasMaxLength(20);

            entity.HasOne(a => a.JobPosting)
                  .WithMany(j => j.Applications)
                  .HasForeignKey(a => a.JobPostingId)
                  .OnDelete(DeleteBehavior.Cascade);
        });

        // ===== ContactMessage =====
        modelBuilder.Entity<ContactMessage>(entity =>
        {
            entity.HasKey(c => c.Id);
            entity.Property(c => c.Name).IsRequired().HasMaxLength(150);
            entity.Property(c => c.Email).IsRequired().HasMaxLength(200);
            entity.Property(c => c.Message).IsRequired().HasMaxLength(2000);
        });

        // ===== Seed data: default roles =====
        // Fixed Ids used so RoleId references (e.g. AuthService.DefaultUserRoleId) stay stable.
        modelBuilder.Entity<Role>().HasData(
            new Role { Id = 1, Name = "Admin" },
            new Role { Id = 2, Name = "User" }
        );
    }
}
