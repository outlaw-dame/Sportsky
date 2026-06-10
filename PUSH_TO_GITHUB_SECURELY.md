# Push to GitHub Securely

Do not use any token that appeared in chat. Treat it as compromised.

## 1. Revoke exposed token

GitHub → Settings → Developer settings → Personal access tokens → revoke the exposed token.

## 2. Create repo securely

Preferred:

```bash
gh auth login
gh repo create outlaw-dame/sportsky --private --source=. --remote=origin --push
```

If using an organization/account other than `outlaw-dame`, change the owner.

## 3. Initial validation before push

```bash
pnpm install
pnpm validate
git init
git add .
git commit -m "chore: initialize Sportsky monorepo"
```

## 4. Push manually if needed

```bash
git branch -M main
git remote add origin git@github.com:outlaw-dame/sportsky.git
git push -u origin main
```

## 5. After push

Enable branch protection: require PRs, require CI checks, block force pushes, block main branch deletion.
