import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "@tanstack/react-router";

const fetchCharacterById = async (id: string) => {
  const res = await axios.get(
    `https://rickandmortyapi.com/api/character/${id}`
  );
  return res.data;
};

const CharacterDetail = () => {
  const { id } = useParams({ from: "/character/$id" });

  const { data, isLoading } = useQuery({
    queryKey: ["character", id],
    queryFn: () => fetchCharacterById(id),
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h2>{data.name}</h2>
      <img src={data.image} alt={data.name} />
      <p>Status: {data.status}</p>
      <p>Species: {data.species}</p>
      <p>Gender: {data.gender}</p>
      <p>Origin: {data.origin.name}</p>
    </div>
  );
};

export default CharacterDetail;
