import { Link, useNavigate } from "react-router-dom";

type LinkBtnProps = React.PropsWithChildren & {
  to: string;
};

export default function LinkButton({ to, children }: LinkBtnProps) {
  const navigate = useNavigate();
  const classNames =
    "text-sm text-blue-500 hover:text-blue-600 hover:underline";

  if (to === "-1")
    return (
      <button type="button" className={classNames} onClick={() => navigate(-1)}>
        {children || "Voltar"}
      </button>
    );

  return (
    <Link to={to} className={classNames}>
      {children}
    </Link>
  );
}
