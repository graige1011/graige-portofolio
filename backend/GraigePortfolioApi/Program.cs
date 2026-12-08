using GraigePortfolioApi.Data;
using GraigePortfolioApi.Services;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Controllers
builder.Services.AddControllers();

// Database
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")
    )
);

// ASP.NET Core Identity
builder.Services
    .AddIdentity<IdentityUser, IdentityRole>()
    .AddEntityFrameworkStores<AppDbContext>()
    .AddDefaultTokenProviders();

// Authorization
builder.Services.AddAuthorization();

// CORS for React frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactApp", policy =>
    {
        policy
            .WithOrigins(
    "http://localhost:5173",
    "http://localhost:3000"
)
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

// Existing services
builder.Services.AddScoped<ProjectService>();
builder.Services.AddScoped<BlogpostService>();

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Swagger
app.UseSwagger();
app.UseSwaggerUI();

app.UseHttpsRedirection();

// Allow React frontend to call the API
app.UseCors("ReactApp");

// Authentication checks who the user is.
app.UseAuthentication();

// Authorization checks what the user is allowed to do.
app.UseAuthorization();

app.MapControllers();

// Create the required roles when the API starts.
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;

    // Apply EF Core migrations first.
   var db =
    services.GetRequiredService<AppDbContext>();

if (!app.Environment.IsEnvironment("Testing"))
{
    await db.Database.MigrateAsync();
}

    // Create required Identity roles.
    var roleManager =
        services.GetRequiredService<RoleManager<IdentityRole>>();

    string[] roles =
    {
        "Gast",
        "Editor",
        "Admin"
    };

    foreach (var role in roles)
    {
        if (!await roleManager.RoleExistsAsync(role))
        {
            await roleManager.CreateAsync(
                new IdentityRole(role)
            );
        }
    }
}

app.Run();

public partial class Program { }