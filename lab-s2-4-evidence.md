Who would I let install this MCP? what data does it leak? what would a reviewer ask me before whitelisting? 

Considering the list_accounts tool exposes user information that contains people's names, emails and account ids, I wouldnt share this MCP with just anyone. Only someone within the same project/organisation, who can be trusted with this data. The data can be harmful in malicious hands. 

A reviewer would probably ask what can this tool do and what rights does it have.

stack
- npm

the wiring command you used
- claude mcp add --scope project crm -- node mcp/crm-server.ts

tracked config file
- crm-server.ts