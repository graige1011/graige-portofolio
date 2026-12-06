using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;

namespace GraigePortfolioApi.Tests;

public class BlogpostsTests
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
            email = "blogeditor@example.com",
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
    public async Task GetBlogposts_WithoutLogin_ReturnsOk()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = factory.CreateClient();

        // Act
        var response = await client.GetAsync("/api/Blogposts");

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task PostBlogpost_WithoutLogin_ReturnsUnauthorized()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = factory.CreateClient();

        var blogpost = new
        {
            title = "Unauthorized Blog",
            content = "Should fail",
            publicationDate = DateTime.Now
        };

        // Act
        var response =
            await client.PostAsJsonAsync("/api/Blogposts", blogpost);

        // Assert
        Assert.Equal(
            HttpStatusCode.Unauthorized,
            response.StatusCode);
    }

    [Fact]
    public async Task Editor_PostBlogpost_CreatesBlogpost()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = await CreateEditorClient(factory);

        var blogpost = new
        {
            title = "New Blogpost",
            content = "Created during test",
            publicationDate = DateTime.Now
        };

        // Act
        var response =
            await client.PostAsJsonAsync("/api/Blogposts", blogpost);

        // Assert
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);

        var json =
            await response.Content.ReadFromJsonAsync<JsonElement>();

        Assert.Equal(
            "New Blogpost",
            json.GetProperty("title").GetString());
    }

    [Fact]
    public async Task Editor_PutBlogpost_UpdatesBlogpost()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = await CreateEditorClient(factory);

        var blogpost = new
        {
            title = "Original Blogpost",
            content = "Original content",
            publicationDate = DateTime.Now
        };

        var createResponse =
            await client.PostAsJsonAsync("/api/Blogposts", blogpost);

        var created =
            await createResponse.Content.ReadFromJsonAsync<JsonElement>();

        var id = created.GetProperty("id").GetInt32();

        var updatedBlogpost = new
        {
            title = "Updated Blogpost",
            content = "Updated content",
            publicationDate = DateTime.Now
        };

        // Act
        var response =
            await client.PutAsJsonAsync(
                $"/api/Blogposts/{id}",
                updatedBlogpost);

        // Assert
        Assert.Equal(
            HttpStatusCode.NoContent,
            response.StatusCode);

        var getResponse =
            await client.GetAsync($"/api/Blogposts/{id}");

        var result =
            await getResponse.Content.ReadFromJsonAsync<JsonElement>();

        Assert.Equal(
            "Updated Blogpost",
            result.GetProperty("title").GetString());
    }

    [Fact]
    public async Task Editor_DeleteBlogpost_BlogpostNoLongerExists()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = await CreateEditorClient(factory);

        var blogpost = new
        {
            title = "Delete Me",
            content = "This will be deleted",
            publicationDate = DateTime.Now
        };

        var createResponse =
            await client.PostAsJsonAsync("/api/Blogposts", blogpost);

        var created =
            await createResponse.Content.ReadFromJsonAsync<JsonElement>();

        var id = created.GetProperty("id").GetInt32();

        // Act
        var deleteResponse =
            await client.DeleteAsync($"/api/Blogposts/{id}");

        var getResponse =
            await client.GetAsync($"/api/Blogposts/{id}");

        // Assert
        Assert.Equal(
            HttpStatusCode.NoContent,
            deleteResponse.StatusCode);

        Assert.Equal(
            HttpStatusCode.NotFound,
            getResponse.StatusCode);
    }

    [Fact]
    public async Task GetBlogpost_UnknownId_ReturnsNotFound()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = factory.CreateClient();

        // Act
        var response =
            await client.GetAsync("/api/Blogposts/999999");

        // Assert
        Assert.Equal(
            HttpStatusCode.NotFound,
            response.StatusCode);
    }
}