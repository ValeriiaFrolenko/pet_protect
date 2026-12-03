import { SkeletonCardList } from '../../components/CardSkeletonGrid';
import { PAGE_SIZE } from '../../lib/paginate';

/**
 * Заповнювач каталогу на час завантаження: рядок підсумку, повна сторінка карток і місце під
 * пагінацію. Займає стільки ж місця, скільки готовий каталог, тому футер і решта сторінки не
 * зміщуються після отримання даних.
 */
export function CatalogSkeleton() {
    return (
        <div role="status">
            <span className="visually-hidden">Loading...</span>
            <div aria-hidden="true">
                <div className="catalog__summary" />
                <SkeletonCardList count={PAGE_SIZE} />
                <div className="pagination pagination--placeholder" />
            </div>
        </div>
    );
}
