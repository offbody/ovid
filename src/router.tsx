import { type AnchorHTMLAttributes, type ReactNode, useSyncExternalStore } from "react";

const subscribe = (listener: () => void) => {
  window.addEventListener("popstate", listener);
  window.addEventListener("hashchange", listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener("hashchange", listener);
  };
};

const getSnapshot = () => window.location.pathname + window.location.search + window.location.hash;

export function useLocation() {
  return useSyncExternalStore(subscribe, getSnapshot, () => "/");
}

export function navigate(href: string) {
  const destination = new URL(href, window.location.origin);
  if (destination.origin !== window.location.origin) {
    window.location.href = destination.href;
    return;
  }

  window.history.pushState({}, "", destination.pathname + destination.search + destination.hash);
  window.dispatchEvent(new PopStateEvent("popstate"));

  if (destination.hash) {
    window.setTimeout(() => {
      document.querySelector(destination.hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { children?: ReactNode };

export function Link({ href, onClick, target, ...props }: LinkProps) {
  const value = typeof href === "string" ? href : "";
  const isExternal = /^(?:[a-z]+:|\/\/)/i.test(value);

  return (
    <a
      {...props}
      href={value}
      target={target}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || target === "_blank" || isExternal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(value);
      }}
    />
  );
}
