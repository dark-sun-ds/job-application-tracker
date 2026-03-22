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
  return <div className={`border rounded-lg ${otherStyles}`}>{children}</div>;
};

const CardHeader = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: TailwindClass;
}) => {
  const otherStyles = className || "";
  return <div className={`px-6 ${otherStyles}`}>{children}</div>;
};

const CardTitle = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: TailwindClass;
}) => {
  const otherStyles = className || "";
  return <h1 className={`${otherStyles}`}>{children}</h1>;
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

const CardContent = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: TailwindClass;
}) => {
  const otherStyles = className || "";
  return <div className={`px-6 ${otherStyles}`}>{children}</div>;
};

export { Card, CardHeader, CardTitle, CardDescription, CardContent };
