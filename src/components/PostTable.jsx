import React from "react";
import { useQuery } from "@tanstack/react-query";

const fetchPosts = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!response.ok) {
        throw new Error("Lỗi khi gọi API");
    }

    return response.json();
};

function PostTable() {
    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
        isFetching
    } = useQuery({
        queryKey: ["posts"],
        queryFn: fetchPosts
    });

    if (isLoading) {
        return <p>Đang tải dữ liệu...</p>;
    }

    if (isError) {
        return <p>Lỗi: {error.message}</p>;
    }

    return (
        <div>
            <button onClick={refetch} style={{ marginBottom: "15px" }}>
                Reload
            </button>

            {isFetching && <p>Đang tải lại dữ liệu...</p>}

            <table
                border="1"
                cellPadding="10"
                cellSpacing="0"
                style={{ width: "100%", borderCollapse: "collapse" }}
            >
                <thead>
                    <tr>
                        <th>id</th>
                        <th>title</th>
                        <th>body</th>
                        <th>status</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((post) => (
                        <tr key={post.id}>
                            <td>{post.id}</td>
                            <td>{post.title}</td>
                            <td>{post.body}</td>
                            <td>Success</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default PostTable;