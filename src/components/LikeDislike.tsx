interface LikeDislikeProps {
  value: "like" | "dislike" | null
  onLike: () => void
  onDislike: () => void
}

function LikeDislike({ value, onLike, onDislike }: LikeDislikeProps) {
  return (
    <div className="likes">
      <button
        className={value === "like" ? "active" : ""}
        onClick={onLike}
      >
        👍
      </button>

      <button
        className={value === "dislike" ? "active" : ""}
        onClick={onDislike}
      >
        👎
      </button>
    </div>
  )
}

export default LikeDislike