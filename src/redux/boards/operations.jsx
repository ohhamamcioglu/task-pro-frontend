import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axios";

export const fetchBoards = createAsyncThunk(
  "boards/fetchBoards",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`/boards`);
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

export const addBoard = createAsyncThunk(
  "boards/addBoard",
  async (board, thunkAPI) => {
    try {
      const payload = {
        titleBoard: board.titleBoard || board.title || "New board",
        background: board.background ?? null,
        icon: board.icon ?? "default",
        filter: board.filter ?? "default",
      };
      const response = await axiosInstance.post(`/boards`, payload);
      return response.data;
    } catch (e) {
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);

export const getBoardById = createAsyncThunk(
  "boards/getBoardById",
  async (boardId, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`/boards/${boardId}`);
      return response.data;
    } catch (e) {
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);

export const moveCard = createAsyncThunk(
  "boards/moveCard",
  async ({ toColumnId, cardId }, thunkAPI) => {
    try {
      const response = await axiosInstance.patch(`/cards/${cardId}`, {
        columnId: toColumnId,
      });
      return response.data;
    } catch (e) {
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);

export const editBoardById = createAsyncThunk(
  "boards/editBoardById",
  async (params, thunkAPI) => {
    try {
      const { boardId, updatedData } = params;
      const response = await axiosInstance.put(`/boards/${boardId}`, {
        ...updatedData,
      });
      return response.data;
    } catch (e) {
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);

export const deleteBoard = createAsyncThunk(
  "boards/deleteBoard",
  async (boardId, thunkAPI) => {
    try {
      const response = await axiosInstance.delete(`/boards/${boardId}`);
      return response.data;
    } catch (e) {
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);

export const boardFilter = createAsyncThunk(
  "boards/boardFilter",
  async (params, thunkAPI) => {
    try {
      const { boardId, filter } = params;
      const response = await axiosInstance.patch(`/boards/${boardId}`, {
        filter,
      });
      return response.data.filter ?? filter;
    } catch (e) {
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);
