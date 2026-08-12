namespace ITCompanyPro.Domain.Entities;

public class JobApplication
{
    public int Id { get; set; }

    public int JobPostingId { get; set; }
    public JobPosting? JobPosting { get; set; }

    public string ApplicantName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string ResumeUrl { get; set; } = string.Empty;

    public DateTime AppliedDate { get; set; } = DateTime.UtcNow;
}
