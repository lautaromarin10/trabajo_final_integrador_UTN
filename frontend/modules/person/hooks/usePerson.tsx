import {
  getPersons,
  PersonFilters,
} from "@modules/person/services/getPersons";
import { useQuery } from "@tanstack/react-query";

const usePerson = (filters: PersonFilters = {}) => {
  const queryUser = useQuery({
    queryKey: ["person", filters],
    queryFn: () => getPersons(filters),
  });

  return {
    data: queryUser.data,
    isLoading: queryUser.isLoading,
    error: queryUser.error,
  };
};

export default usePerson;
