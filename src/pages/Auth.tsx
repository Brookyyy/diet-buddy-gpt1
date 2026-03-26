import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SignIn } from '@/components/SignIn';
import { SignUp } from '@/components/SignUp';

export const Auth = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Tabs defaultValue="signin" className="w-full max-w-md">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="signin">Sign In</TabsTrigger>
          <TabsTrigger value="signup">Sign Up</TabsTrigger>
        </TabsList>
        <TabsContent value="signin">
          <SignIn />
        </TabsContent>
        <TabsContent value="signup">
          <SignUp />
        </TabsContent>
      </Tabs>
    </div>
  );
};