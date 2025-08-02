# GitHub Push Instructions

After you've created a GitHub repository, run these commands in your terminal:

```
# Replace YOUR_USERNAME with your GitHub username
# Replace REPO_NAME with your repository name

# Add the GitHub repository as a remote
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename the master branch to main (if needed)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

If you're using GitHub CLI, you can create and push to a repository with:

```
# Install GitHub CLI if not already installed
# Then run:
gh repo create REPO_NAME --private --source=. --push
```

If you're using SSH instead of HTTPS:

```
git remote add origin git@github.com:YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```
