import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useParams } from "react-router-dom";

import { Board } from "../../components/Board/Board";
import { HeaderDashboard } from "../../components/HeaderDashboard/HeaderDashboard";
import Loader from "../../components/Loader";
import { MainWrapper, MainDashboard } from "../../components/MainPage/MainPage.styled.jsx";
import { selectCurrentBoard, selectIsLoading } from "../../redux/boards/selectors";
import { getBoardById } from "../../redux/boards/operations";

const BoardPage = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { boardId } = useParams();

  const { board } = useSelector(selectCurrentBoard);
  const isLoading = useSelector(selectIsLoading);

  useEffect(() => {
    if (boardId) {
      dispatch(getBoardById(boardId));
    }
  }, [boardId, dispatch]);

  return (
    <MainWrapper
      background={board ? board.background : "default"}
      loc={location.pathname}
    >
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <HeaderDashboard />
          <MainDashboard>
            <Board />
          </MainDashboard>
        </>
      )}
    </MainWrapper>
  );
};

export default BoardPage;
