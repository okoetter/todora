export type Task = {
  id: string
  title: string
  done: boolean
  createdAt: string
  updatedAt: string
  dueDate?: string | null
  tags: string[]
  order: number
}
