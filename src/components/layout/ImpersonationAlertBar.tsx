import { clientConfig } from "@/config/clientConfig";

/**
 * Optional public alert strip warning investors of impersonation activity.
 * Controlled solely via `clientConfig.disclosures.impersonationAlert.active`.
 */
export function ImpersonationAlertBar() {
  const alert = clientConfig.disclosures.impersonationAlert;

  if (!alert.active) {
    return null;
  }

  return (
    <div
      role="alert"
      className="print-avoid-break border-b border-red-300 bg-red-50 text-red-900 print:border-slate-400 print:bg-white print:text-slate-900"
    >
      <div className="mx-auto flex max-w-6xl items-start gap-3 px-4 py-3 text-sm leading-6 sm:px-6 lg:px-8">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="mt-0.5 h-5 w-5 shrink-0 text-red-700 print:text-slate-900"
        >
          <path
            fillRule="evenodd"
            d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495ZM10 5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 5Zm0 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
            clipRule="evenodd"
          />
        </svg>
        <div className="space-y-1">
          <p className="font-semibold">
            Public Impersonation Alert
            {alert.publishedDate ? (
              <span className="ml-2 font-normal text-red-800 print:text-slate-700">
                (Published: {alert.publishedDate})
              </span>
            ) : null}
          </p>
          <p>{alert.message}</p>
          {alert.officialChannelsNote ? (
            <p className="text-red-800 print:text-slate-700">
              {alert.officialChannelsNote}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
