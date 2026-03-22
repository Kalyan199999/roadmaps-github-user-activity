const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

async function userActivity(userName) 
{
    
    try 
    {
        const response = await fetch(`https://api.github.com/users/${userName}/events`);

        // Check if the user actually exists
        if (!response.ok) {
            if (response.status === 404) throw new Error("User not found. Please check the username.");
            throw new Error(`GitHub API Error: ${response.status}`);
        }

        const data = await response.json();

        if (data.length === 0) {
            console.log(`No recent activity found for ${userName}.`);
            return;
        }

        console.log(`\nRecent activity for ${userName}:`);

        console.log(data);
        
    } catch (error) {
        console.log("Error:", error.message);
    }
}

readline.question('Enter your GitHub username: ', (userName) => {
  console.log(`Searching for ${userName}...`);
    userActivity(userName);
  readline.close();
});