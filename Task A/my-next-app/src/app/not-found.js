import Link from "next/link"
export default function notFound() {
    return (
        <div>

            <h2>Oops! Page not found</h2>
            <Link href="/">
                <button style={{
                    marginTop: "20px",
                    padding: "10px 20px",
                    backgroundColor: "black",
                    color: "white",
                    border: "none",
                    cursor: "pointer"
                }}>
                    Go Back Home
                </button>
            </Link>
        </div>
    )
}