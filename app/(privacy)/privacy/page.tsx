import Notice, { noticeMetadata } from "../Notice";

export const metadata = noticeMetadata("en");

export default function Page() {
  return <Notice lang="en" />;
}
