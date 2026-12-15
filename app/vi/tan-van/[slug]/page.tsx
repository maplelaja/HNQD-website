import { Reflection, reflectionMetadata } from "@/components/Reflections";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return reflectionMetadata("vi", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <Reflection lang="vi" slug={(await params).slug} />;
}
