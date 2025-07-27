import { Fragment, ReactNode } from "react";

type ClassroomLayoutProps = {
  children: ReactNode;
};

export function ClassroomLayout({ children }: ClassroomLayoutProps) {
  return (
    <Fragment>
      <div className="5 container my-5 space-y-2">{children}</div>
    </Fragment>
  );
}
