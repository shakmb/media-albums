import { useEffect } from "react";
import { useSelector } from "react-redux";
import { fetchUsers, addUser } from "../store";
import Button from "./Button";
import Skeleton from "./Skeleton";
import { useThunk } from "../hooks/use-thunk";
import UsersListItem from "./UsersListItem";

// refactored into its own hooks file
// function useThunk(thunk) {
//   const dispatch = useDispatch();

//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const runThunk = useCallback(
//     (arg) => {
//       setIsLoading(true);
//       dispatch(thunk(arg))
//         .unwrap()
//         .then()
//         .catch((err) => setError(err))
//         .finally(() => setIsLoading(false));
//     },
//     [dispatch, thunk]
//   );

//   return [runThunk, isLoading, error];
// }

function UsersList() {
  const [doFetchUsers, isLoadingUsers, loadingUsersError] =
    useThunk(fetchUsers);

  const [doCreateUser, isCreatingUser, creatingUserError] = useThunk(addUser);
  // below 4 lines replaced by custom hook refactor
  // const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  // const [loadingUsersError, setLoadingUsersError] = useState(null);
  // const [isCreatingUser, setIsCreatingUSer] = useState(false);
  // const [creatingUserError, setCreatingUserError] = useState(null);

  // const dispatch = useDispatch();
  // const { isLoading, data, error } = useSelector((state) => {
  // above line replaced by below as using component state now for this in the if conditions
  const { data } = useSelector((state) => {
    return state.users;
  });

  console.log("users data", data);

  // previous useeffect before the custom hook refactor
  // useEffect(() => {
  //   setIsLoadingUsers(true);
  //   dispatch(fetchUsers())
  //     .unwrap()
  //     .then(() => {
  //       // dont need the below update or add it in catch because finally handles it for both
  //       // setIsLoadingUsers(false);
  //     })
  //     .catch((err) => {
  //       setIsLoadingUsers(err);
  //     })
  //     .finally(() => {
  //       setIsLoadingUsers(false);
  //     });
  // }, [dispatch]);

  useEffect(() => {
    doFetchUsers();
  }, [doFetchUsers]);

  const handleUserAdd = () => {
    // removed this code after the custom hook refactor
    // setIsCreatingUSer(true);
    // dispatch(addUser())
    //   .unwrap()
    //   .then()
    //   .catch((err) => setCreatingUserError(err))
    //   .finally(() => setIsCreatingUSer(false));

    doCreateUser();
  };

  let content;

  if (isLoadingUsers) {
    // return <div>Loading...</div>;
    content = <Skeleton className="h-10 w-full" times={6} />;
  } else if (loadingUsersError) {
    content = <div>Error fetching data...</div>;
  } else {
    content = data.map((user) => {
      // copy this over to the userslistitem component as a refactor
      // return (
      //   <div key={user.id} className="mb-2 border rounded">
      //     <div className="flex p-2 justify-between items-center cursor-pointer">
      //       {user.name}
      //       {console.log("rendered users", user)}
      //     </div>
      //   </div>
      // );

      return <UsersListItem key={user.id} user={user} />;
    });
  }

  return (
    <div>
      <div className="flex flex-row justify-between items-center m-3">
        <h1 className="m-2 text-xl">Users</h1>
        <Button loading={isCreatingUser} onClick={handleUserAdd}>
          + Add User
        </Button>
        {creatingUserError && "creating user error"}
      </div>
      {content}
    </div>
  );
}

export default UsersList;
