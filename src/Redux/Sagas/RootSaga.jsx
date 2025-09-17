import { all } from "redux-saga/effects";
import mainCategorySagas from "./MainCategorySagas";
import subcategorySagas from "./SubcategorySagas";
import brandSagas from "./BrandSagas";
import testimonialSagas from "./TestimonialSagas";
import productSagas from "./ProductSagas";


export default function* RootSaga() {
    yield all([
        mainCategorySagas(),
        subcategorySagas(),
        productSagas(),
        testimonialSagas(),
        brandSagas(),

    ])
}