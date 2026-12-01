function normalizePath(path) {
  if (!path || path === '/') {
    return '/'
  }
  return path.replace(/\/+$/, '')
}

function searchItems(items, targetPath, ancestors) {
  for (const item of items) {
    const itemPath = normalizePath(item.to)
    if (itemPath === targetPath) {
      return { item, ancestors }
    }

    if (item.children?.length) {
      const match = searchItems(item.children, targetPath, [
        ...ancestors,
        item.id,
      ])
      if (match) {
        return match
      }
    }
  }

  return null
}

export function findSidebarTopicByPath(categories, pathname) {
  const targetPath = normalizePath(pathname)

  for (const category of categories) {
    const match = searchItems(category.items, targetPath, [category.id])
    if (match) {
      return {
        category,
        topic: match.item,
        ancestorIds: match.ancestors,
      }
    }
  }

  return null
}

function collectTopics(items, categoryTitle, list) {
  for (const item of items) {
    list.push({
      title: item.title,
      subtitle: item.description || item.to,
      to: item.to,
      category: categoryTitle,
    })

    if (item.children?.length) {
      collectTopics(item.children, categoryTitle, list)
    }
  }
}

export function flattenSidebarTopics(categories) {
  const list = []
  for (const category of categories) {
    collectTopics(category.items, category.title, list)
  }
  return list
}

function collectModuleTopics(items, list) {
  for (const item of items) {
    if (normalizePath(item.to) !== '/tutorials') {
      list.push(item)
    }

    if (item.children?.length) {
      collectModuleTopics(item.children, list)
    }
  }
}

export function flattenModuleTopics(category) {
  if (!category) {
    return []
  }
  const list = []
  collectModuleTopics(category.items, list)
  return list
}

export function getModuleNeighbors(categories, pathname) {
  const targetPath = normalizePath(pathname)
  const match = findSidebarTopicByPath(categories, targetPath)

  if (!match) {
    return null
  }

  const orderedTopics = flattenModuleTopics(match.category)
  const currentIndex = orderedTopics.findIndex(
    (topic) => normalizePath(topic.to) === targetPath,
  )

  if (currentIndex === -1) {
    return null
  }

  return {
    category: match.category,
    current: orderedTopics[currentIndex],
    previous: currentIndex > 0 ? orderedTopics[currentIndex - 1] : null,
    next:
      currentIndex < orderedTopics.length - 1
        ? orderedTopics[currentIndex + 1]
        : null,
    isFirst: currentIndex === 0,
    isLast: currentIndex === orderedTopics.length - 1,
    position: currentIndex + 1,
    total: orderedTopics.length,
  }
}
