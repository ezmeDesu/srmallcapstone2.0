const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function main() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { role: 'asc' }
    });

    const groupedUsers = {
      ADMIN: [],
      TENANT: [],
      USER: []
    };

    // Grouping users
    users.forEach(u => {
      if (groupedUsers[u.role] !== undefined) {
        groupedUsers[u.role].push(u);
      } else {
        // Fallback for custom roles if any
        groupedUsers['USER'].push(u);
      }
    });

    let output = '--- ACCOUNT LIST ---\n\n';

    // Formatting ADMINS
    output += '👑 ADMIN ACCOUNTS:\n';
    if (groupedUsers.ADMIN.length === 0) output += '  (None)\n';
    groupedUsers.ADMIN.forEach(u => {
      output += `  - Email: ${u.email} | Password: ${u.password} | Name: ${u.name || 'N/A'}\n`;
    });
    output += '\n';

    // Formatting TENANTS
    output += '🏪 TENANT ACCOUNTS:\n';
    if (groupedUsers.TENANT.length === 0) output += '  (None)\n';
    groupedUsers.TENANT.forEach(u => {
      output += `  - Email: ${u.email} | Password: ${u.password} | Name: ${u.name || 'N/A'}\n`;
    });
    output += '\n';

    // Formatting USERS
    output += '👤 STANDARD USERS:\n';
    if (groupedUsers.USER.length === 0) output += '  (None)\n';
    groupedUsers.USER.forEach(u => {
      output += `  - Email: ${u.email} | Password: ${u.password} | Name: ${u.name || 'N/A'}\n`;
    });

    // Logging to console
    console.log(output);

    // Saving to file
    const outputPath = path.join(__dirname, 'accounts_list.txt');
    fs.writeFileSync(outputPath, output);
    console.log(`\n✅ Output saved successfully to: ${outputPath}`);

  } catch (err) {
    console.error('Error fetching accounts:', err);
  } finally {
    await prisma.$disconnect();
    process.exit(0);
  }
}

main();
