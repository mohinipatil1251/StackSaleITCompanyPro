using Google.Apis.Auth.OAuth2;
using Google.Apis.Gmail.v1;
using Google.Apis.Gmail.v1.Data;
using Google.Apis.Services;
using ITCompanyPro.Application.DTOs;
using Microsoft.Extensions.Configuration;
using MimeKit;

namespace ITCompanyPro.Application.Services;

public class ContactService
{
    private readonly IConfiguration _configuration;

    public ContactService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public async Task SubmitAsync(ContactMessageDto dto)
    {
        var fromEmail = _configuration["Email:FromEmail"];
        var toEmail = _configuration["Email:ToEmail"];

        if (string.IsNullOrWhiteSpace(fromEmail) ||
            string.IsNullOrWhiteSpace(toEmail))
        {
            throw new InvalidOperationException(
                "Email settings are not configured."
            );
        }

        var message = new MimeMessage();

        message.From.Add(
            new MailboxAddress("StackSale Website", fromEmail)
        );

        message.To.Add(
            MailboxAddress.Parse(toEmail)
        );

        if (!string.IsNullOrWhiteSpace(dto.Email))
        {
            message.ReplyTo.Add(
                MailboxAddress.Parse(dto.Email)
            );
        }

        message.Subject =
            $"New Contact Enquiry - {dto.Name}";

        message.Body = new TextPart("plain")
        {
            Text =
                $"""
                New Contact Enquiry
                ====================

                Name:
                {dto.Name}

                Email:
                {dto.Email}

                Phone:
                {dto.Phone}

                Message:
                {dto.Message}

                ====================
                Sent from StackSale Website
                """
        };

        using var stream = new MemoryStream();

        await message.WriteToAsync(stream);

        var rawMessage = Convert.ToBase64String(
            stream.ToArray()
        )
        .Replace("+", "-")
        .Replace("/", "_")
        .Replace("=", "");

        var gmailMessage = new Message
        {
            Raw = rawMessage
        };

        // Gmail service
        var credential = await GoogleWebAuthorizationBroker
            .AuthorizeAsync(
                GoogleClientSecrets
                    .FromFile("credentials.json")
                    .Secrets,
                new[] { GmailService.Scope.GmailSend },
                "user",
                CancellationToken.None
            );

        var service = new GmailService(
            new BaseClientService.Initializer
            {
                HttpClientInitializer = credential,
                ApplicationName = "StackSale Website"
            }
        );

        await service.Users.Messages.Send(
            gmailMessage,
            "me"
        ).ExecuteAsync();
    }
}