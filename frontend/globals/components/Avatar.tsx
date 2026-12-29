import BoringAvatar from "boring-avatars";

interface AvatarProps {
  name: string;
  className?: string;
}

const Avatar = ({ name, className }: AvatarProps) => {
  return <BoringAvatar variant="marble" name={name} className={className} />;
};
export default Avatar;
