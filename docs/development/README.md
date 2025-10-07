# Development Guides

Developer resources, best practices, and quick references.

## 📋 Available Guides

### [onboarding.md](./onboarding.md)
**New Developer Onboarding**
- Prerequisites and setup steps
- Getting started checklist
- Common issues and solutions
- Verification procedures

### [environment-summary.md](./environment-summary.md)
**Development Environment Summary**
- Complete environment overview
- Tool configurations
- Development workflow

### [testing-guide.md](./testing-guide.md)
**Testing Practices & Examples**
- Unit testing with Vitest
- E2E testing with Playwright
- Test writing guidelines
- Coverage requirements

### [typescript-enhancements.md](./typescript-enhancements.md)
**TypeScript Improvements**
- Advanced type patterns
- Type safety enhancements
- Best practices
- Common patterns

### [quick-reference.md](./quick-reference.md)
**Quick Reference Guide**
- Common commands
- File structure overview
- Useful shortcuts
- Development tips

### [blog-list-practices.md](./blog-list-practices.md)
**Blog List Component Best Practices**
- Component structure
- Performance optimization
- Accessibility considerations
- State management

---

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run tests
pnpm test

# Run E2E tests
pnpm test:e2e

# Build for production
pnpm build
```

## 🛠️ Development Workflow

1. **Create feature branch**: `git checkout -b feature/your-feature`
2. **Make changes**: Edit code following guidelines
3. **Test locally**: Run `pnpm test` and `pnpm test:e2e`
4. **Commit**: Use conventional commits
5. **Push**: Create pull request

## 📚 Key Conventions

- **Naming**: Use kebab-case for files, PascalCase for components
- **Commits**: Follow conventional commits format
- **Testing**: Maintain 70%+ test coverage
- **Code Style**: Prettier auto-formats on save

[← Back to Docs](../README.md)
