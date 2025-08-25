"use client";

import { setActiveTab } from "@/redux/slices/tabsSlice";
import { RootState } from "@/redux/store";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

type TabsProps = {
  defaultValue: string;
  className?: string;
  children: React.ReactNode;
};

type TabsListProps = {
  className?: string;
  children: React.ReactNode;
};

type TabsTriggerProps = {
  value: string;
  children: React.ReactNode;
};

type TabsContentProps = {
  value: string;
  children: React.ReactNode;
};

export function Tabs({ defaultValue, className = "", children }: TabsProps) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setActiveTab(defaultValue));
  }, [defaultValue, dispatch]);

  return <div className={className}>{children}</div>;
}

export function TabsList({ className = "", children }: TabsListProps) {
  return (
    <div className={`flex space-x-1 rounded-lg bg-gray-100 p-1 ${className}`}>
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children }: TabsTriggerProps) {
  const dispatch = useDispatch();
  const activeTab = useSelector((state: RootState) => state.tabs.activeTab);
  const isSelected = value === activeTab;

  return (
    <button
      className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
        isSelected
          ? "bg-white text-gray-900 shadow"
          : "text-gray-600 hover:text-gray-900"
      }`}
      onClick={() => dispatch(setActiveTab(value))}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children }: TabsContentProps) {
  const activeTab = useSelector((state: RootState) => state.tabs.activeTab);

  if (value !== activeTab) return null;

  return <div>{children}</div>;
}
