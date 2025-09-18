# Hygraph Blog Integration

This document outlines the implementation of Hygraph blog integration in the Angular CV application.

## Overview

The blog feature allows you to:
- Display a list of blog articles from Hygraph
- View individual articles with full markdown and Mermaid diagram support
- Navigate between blog posts and back to the main portfolio

## Implementation Details

### 1. Dependencies Added
- `ngx-markdown@19.1.0` - For markdown rendering
- `mermaid@10.9.1` - For diagram rendering

### 2. Files Created/Modified

#### New Files:
- `src/app/models/blog.models.ts` - TypeScript interfaces for blog data
- `src/app/services/hygraph.service.ts` - Service for Hygraph API calls
- `src/app/components/blog-list/` - Blog list component
- `src/app/components/blog-detail/` - Blog detail component

#### Modified Files:
- `src/app/app.routes.ts` - Added blog routes
- `src/app/app.component.html` - Added blog navigation link
- `src/app/app.config.ts` - Added MarkdownModule configuration

### 3. API Configuration

The service is configured to use:
- **Endpoint**: `https://eu-west-2.cdn.hygraph.com/content/cmffdtx6d014h07wh7tun2xkg/master`
- **Authentication**: Bearer token included in service
- **GraphQL Queries**: For fetching articles and article details

### 4. Features

#### Blog List Page (`/blog`)
- Displays all articles in a responsive grid layout
- Shows article title, excerpt, publication date, author, and tags
- Includes featured images when available
- Loading and error states
- Clickable cards that navigate to article details

#### Blog Detail Page (`/blog/:slug`)
- Full article content with markdown rendering
- Mermaid diagram support for technical content
- Article metadata (author, publication date, tags)
- Featured image display
- Back navigation to blog list
- Responsive design

### 5. Styling
- Uses Clarity Design System components and styles
- Consistent with the existing application theme
- Responsive design for mobile and desktop
- Custom CSS for markdown content and Mermaid diagrams

### 6. Content Models in Hygraph

Expected content model structure in Hygraph:
```graphql
type Article {
  id: ID!
  title: String!
  content: RichText!
  excerpt: String
  slug: String! @unique
  publishedAt: DateTime!
  updatedAt: DateTime!
  tags: [String!]
  featuredImage: Asset
  author: Author
}

type Author {
  name: String!
  avatar: Asset
}
```

### 7. Usage

1. Create your content model in Hygraph dashboard
2. Add some blog articles with markdown content
3. The articles will automatically appear in your application
4. Navigate to `/blog` to see the list
5. Click on any article to view the full content

### 8. Mermaid Diagram Support

The implementation supports Mermaid diagrams in markdown content. Simply include Mermaid syntax in code blocks:

```mermaid
graph TD
    A[Start] --> B[Process]
    B --> C[End]
```

### 9. Security Notes

- The API token is included in the service for demonstration
- For production, consider using environment variables
- The current token has read-only permissions
- Never expose write/admin tokens in frontend code

## Next Steps

1. Test with actual content in Hygraph
2. Add search and filtering functionality
3. Implement pagination for large numbers of articles
4. Add social sharing features
5. Consider adding comments functionality