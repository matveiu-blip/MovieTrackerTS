export interface IMovie {
  id: number
  title: string
  watched: boolean
  like: "like" | "dislike" | null
}