import { useNavigate } from 'react-router-dom';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { CategoryCard } from '../products/CategoryCard';
import { CATEGORIES } from '../../data/mockProducts';
import { adminStorage } from '../../utils/adminStorage';
import { useSyncedData } from '../../hooks/useSyncedData';
import { useAppDispatch } from '../../hooks/useAppRedux';
import { setSelectedCategory } from '../../features/products/productsSlice';

export function CategorySection() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const categories = useSyncedData(adminStorage.getCategories);

  const handleCategoryClick = (category: typeof CATEGORIES[number]['title']) => {
    dispatch(setSelectedCategory(category));
    navigate('/products');
  };

  return (
    <section className="py-16 sm:py-20 bg-cream-light">
      <Container>
        <SectionHeading
          eyebrow="Our Four Specialties"
          title="Shop by Category"
          subtitle="Crafted in small batches using traditional recipes and pure ingredients."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.title}
              title={cat.title}
              description={cat.description}
              image={cat.image}
              itemCount={cat.itemCount}
              onClick={() => handleCategoryClick(cat.title)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
