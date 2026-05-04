import { TypedUseSelectorHook, useDispatch, useSelector} from 'react-redux';
import type { RotState, AppDispatch } from '../app/store';

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RotState> = useSelector;