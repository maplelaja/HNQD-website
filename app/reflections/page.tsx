import { ReflectionIndex, reflectionMetadata } from "@/components/Reflections";

export const metadata = reflectionMetadata("zh");

export default function Page() {
  return <ReflectionIndex lang="zh" />;
}
