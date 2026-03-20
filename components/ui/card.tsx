import React from "react";
type TailwindClass = string & { __brand?: "tailwind" };

const Card = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: TailwindClass;
}) => {
  const otherStyles = className || "";
  return (
    <div className={`border p-5 rounded-lg ${otherStyles}`}>{children}</div>
  );
};

const CardHeader = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: TailwindClass;
}) => {
  const otherStyles = className || "";
  return <div className={`mb-5 ${otherStyles}`}>{children}</div>;
};

const CardTitle = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: TailwindClass;
}) => {
  const otherStyles = className || "";
  return <h1 className={`mb-4 ${otherStyles}`}>{children}</h1>;
};

const CardDescription = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: TailwindClass;
}) => {
  const otherStyles = className || "";
  return <p className={`${otherStyles}`}>{children}</p>;
};

export { Card, CardHeader, CardTitle, CardDescription };
