import { requireUser } from "~/lib/auth/require-user";
import type { Route } from "./+types/account";
import { useLoaderData } from "react-router";
import { FloatingInput, Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import Avatar from "~/components/avatard";

export async function loader({ request }: Route.LoaderArgs) {
  const { user, profile } = await requireUser(request);
  return { user, profile };
}

export default function AccountSettingsPage() {
  const { user, profile } = useLoaderData<typeof loader>();
  return (
    <div className="p-6 space-y-4">
      <div className="flex items-end gap-4">
        <Avatar userName={user.name} avatarUrl={profile && profile.avatarUrl} />
        <h1 className="text-4xl font-semibold">{user.name}</h1>
      </div>
      <FloatingInput label="Email" defaultValue={profile?.email} />
      {profile && (
        <div className="flex gap-4">
          <FloatingInput
            label="First Name"
            defaultValue={profile.firstName ?? ""}
            containerClassName="flex-1"
          />
          <FloatingInput
            label="Last Name"
            defaultValue={profile.lastName ?? ""}
            containerClassName="flex-1"
          />
        </div>
      )}
      <div>{profile?.email}</div>
      <div>{profile?.firstName}</div>
      <div>{profile?.lastName}</div>
      <div>{profile?.phoneNumber}</div>
      <Button>Update</Button>
    </div>
  );
}
