// Mock contributor photos (the first two are the mock-member avatars in the organisation workspace data;
// the prototype has no real contributors to show).
const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=96&h=96&fit=crop`
const CONTRIBUTOR_AVATARS = [pexels(220453), pexels(1858175), pexels(2379004)]

function ContributorAvatars() {
  return (
    <div className="flex shrink-0 -space-x-2" aria-hidden="true">
      {CONTRIBUTOR_AVATARS.map((src) => (
        <img
          key={src}
          src={src}
          alt=""
          className="size-9 rounded-full bg-muted object-cover ring-2 ring-surface-default"
        />
      ))}
    </div>
  )
}

export { ContributorAvatars }
