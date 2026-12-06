using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;

namespace GraigePortfolioApi.Tests;

public class ProjectsTests
{
    private async Task<HttpClient> CreateEditorClient(
        TestWebApplicationFactory factory)
    {
        var client = factory.CreateClient(
            new Microsoft.AspNetCore.Mvc.Testing.WebApplicationFactoryClientOptions
            {
                HandleCookies = true
            });

        var userData = new
        {
            email = "projecteditor@example.com",
            password = "Test123!"
        };

        // Register
        await client.PostAsJsonAsync("/api/Auth/register", userData);

        // Give Editor role
        using (var scope = factory.Services.CreateScope())
        {
            var userManager =
                scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser>>();

            var user =
                await userManager.FindByEmailAsync(userData.email);

            Assert.NotNull(user);

            await userManager.AddToRoleAsync(user!, "Editor");
        }

        // Login after role change
        await client.PostAsJsonAsync("/api/Auth/login", userData);

        return client;
    }

    [Fact]
    public async Task GetProjects_WithoutLogin_ReturnsOk()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = factory.CreateClient();

        // Act
        var response = await client.GetAsync("/api/Projects");

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task PostProject_WithoutLogin_ReturnsUnauthorized()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = factory.CreateClient();

        var project = new
        {
            title = "Unauthorized Project",
            description = "Should fail",
            category = "Test",
            gitHubUrl = "https://github.com/test",
            date = DateTime.Now
        };

        // Act
        var response =
            await client.PostAsJsonAsync("/api/Projects", project);

        // Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task Editor_PostProject_CreatesProject()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = await CreateEditorClient(factory);

        var project = new
        {
            title = "New Project",
            description = "Created in test",
            category = "Testing",
            gitHubUrl = "https://github.com/test/project",
            date = DateTime.Now
        };

        // Act
        var response =
            await client.PostAsJsonAsync("/api/Projects", project);

        // Assert
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);

        var json =
            await response.Content.ReadFromJsonAsync<JsonElement>();

        Assert.Equal("New Project",
            json.GetProperty("title").GetString());
    }

    [Fact]
    public async Task Editor_PutProject_UpdatesProject()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = await CreateEditorClient(factory);

        var project = new
        {
            title = "Original Project",
            description = "Original description",
            category = "Test",
            gitHubUrl = "https://github.com/test/original",
            date = DateTime.Now
        };

        var createResponse =
            await client.PostAsJsonAsync("/api/Projects", project);

        var created =
            await createResponse.Content.ReadFromJsonAsync<JsonElement>();

        var id = created.GetProperty("id").GetInt32();

        var updatedProject = new
        {
            title = "Updated Project",
            description = "Updated description",
            category = "Updated",
            gitHubUrl = "https://github.com/test/updated",
            date = DateTime.Now
        };

        // Act
        var response =
            await client.PutAsJsonAsync(
                $"/api/Projects/{id}",
                updatedProject);

        // Assert
        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);

        var getResponse =
            await client.GetAsync($"/api/Projects/{id}");

        var result =
            await getResponse.Content.ReadFromJsonAsync<JsonElement>();

        Assert.Equal(
            "Updated Project",
            result.GetProperty("title").GetString());
    }

    [Fact]
    public async Task Editor_DeleteProject_ProjectNoLongerExists()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = await CreateEditorClient(factory);

        var project = new
        {
            title = "Delete Me",
            description = "This project will be deleted",
            category = "Test",
            gitHubUrl = "https://github.com/test/delete",
            date = DateTime.Now
        };

        var createResponse =
            await client.PostAsJsonAsync("/api/Projects", project);

        var created =
            await createResponse.Content.ReadFromJsonAsync<JsonElement>();

        var id = created.GetProperty("id").GetInt32();

        // Act
        var deleteResponse =
            await client.DeleteAsync($"/api/Projects/{id}");

        var getResponse =
            await client.GetAsync($"/api/Projects/{id}");

        // Assert
        Assert.Equal(
            HttpStatusCode.NoContent,
            deleteResponse.StatusCode);

        Assert.Equal(
            HttpStatusCode.NotFound,
            getResponse.StatusCode);
    }
    [Fact]
public async Task Editor_PostProject_InvalidJson_ReturnsBadRequest()
{
    // Arrange
    await using var factory = new TestWebApplicationFactory();
    var client = await CreateEditorClient(factory);

    var invalidJson = new StringContent(
        "{ this is not valid json }",
        System.Text.Encoding.UTF8,
        "application/json"
    );

    // Act
    var response =
        await client.PostAsync("/api/Projects", invalidJson);

    // Assert
    Assert.Equal(
        HttpStatusCode.BadRequest,
        response.StatusCode);
}

    [Fact]
    public async Task GetProject_UnknownId_ReturnsNotFound()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = factory.CreateClient();

        // Act
        var response =
            await client.GetAsync("/api/Projects/999999");

        // Assert
        Assert.Equal(
            HttpStatusCode.NotFound,
            response.StatusCode);
    }
}