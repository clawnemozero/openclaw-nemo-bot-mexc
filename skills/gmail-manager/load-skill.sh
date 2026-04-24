#!/bin/bash
# Email Skill Loader
# Use this to load the gmail-manager skill before email-related prompts

SKILL_DIR="$HOME/.openclaw/workspace/skills/gmail-manager"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}📧 Loading Gmail Manager Skill...${NC}"

# Check if skill directory exists
if [ ! -d "$SKILL_DIR" ]; then
    echo -e "${RED}❌ Skill directory not found: $SKILL_DIR${NC}"
    exit 1
fi

# Check if token exists
TOKEN_PATH="$HOME/.openclaw/workspace/.gmail_token.json"
if [ ! -f "$TOKEN_PATH" ]; then
    echo -e "${RED}⚠️  OAuth token not found!${NC}"
    echo "Run: node $SKILL_DIR/setup.js"
    exit 1
fi

# Check credentials
CREDS_PATH="$HOME/.openclaw/workspace/credentials/gmail_credentials.json"
if [ ! -f "$CREDS_PATH" ]; then
    echo -e "${RED}⚠️  Credentials not found!${NC}"
    echo "Save credentials.json to: $CREDS_PATH"
    exit 1
fi

echo -e "${GREEN}✅ Skill loaded successfully!${NC}"
echo -e "${BLUE}Available commands:${NC}"
echo "  • node $SKILL_DIR/fetch.js          - Read latest emails"
echo "  • node $SKILL_DIR/send.js           - Send email with parameters"
echo "  • node $SKILL_DIR/send-greeting.js  - Send greeting email"
echo ""

# Export skill directory for use in scripts
export GMAIL_SKILL_DIR="$SKILL_DIR"

# Return success
return 0 2>/dev/null || exit 0
