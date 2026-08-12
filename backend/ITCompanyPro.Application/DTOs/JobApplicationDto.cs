using System.ComponentModel.DataAnnotations;

namespace ITCompanyPro.Application.DTOs;

public class JobApplicationDto
{
    [Required]
    public int JobPostingId { get; set; }

    [Required, MaxLength(150)]
    public string ApplicantName { get; set; } = string.Empty;

    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required, Phone]
    public string Phone { get; set; } = string.Empty;

    public string ResumeUrl { get; set; } = string.Empty;
}
