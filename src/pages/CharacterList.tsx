import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import CharacterTable from "../components/CharacterTable";
import { useNavigate, useSearch } from "@tanstack/react-router";

const fetchCharacters = async (page: number) => {
  const res = await axios.get(
    `https://rickandmortyapi.com/api/character?page=${page}`
  );
  return res.data;
};

const CharacterList = () => {
  const navigate = useNavigate();
  const search = useSearch({ from: "/" });
  const currentPage = parseInt(search?.page || "1");
  const [page, setPage] = useState(currentPage);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["characters", page],
    queryFn: () => fetchCharacters(page),
    placeholderData: (prev) => prev,
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    navigate({ to: "/", search: { page: String(newPage) } });
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <button onClick={() => refetch()}>🔄 Refresh</button>
      <CharacterTable data={data.results} />
      <div style={{ marginTop: 10 }}>
        <button
          disabled={page === 1}
          onClick={() => handlePageChange(page - 1)}
        >
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>Page {page}</span>
        <button
          disabled={!data.info.next}
          onClick={() => handlePageChange(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CharacterList;
