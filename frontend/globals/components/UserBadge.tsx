import { useCurrentUser } from "@modules/auth/hooks/useCurrentUser";
import Avatar from "./Avatar";

const UserBadge = () => {
  const { data: user } = useCurrentUser();

  if (!user) return null;

  const full_name = `${user?.persona?.nombre} ${user?.persona?.apellido}`;

  return (
    <div className="flex flex-row items-center gap-2.5 rounded-lg bg-card border py-1.5 px-2.5 duration-300 transition-all group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:p-0">
      <div className="w-fit h-fit mx-0 group-data-[collapsible=icon]:mx-auto">
        <Avatar
          name={user.email}
          className="size-8 group-data-[collapsible=icon]:size-6"
        />
      </div>
      <div className="flex flex-col justify-center w-full overflow-hidden group-data-[collapsible=icon]:hidden">
        <span className="text-sm capitalize line-clamp-1">{full_name}</span>
        <span className="text-xs text-muted-foreground truncate">
          {user?.email}
        </span>
      </div>
    </div>
  );
};

export default UserBadge;
