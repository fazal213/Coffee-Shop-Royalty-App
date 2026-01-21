import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../components/Card';
import { CategoryBadge } from '../components/CategoryBadge';
import { Button } from '../components/Button';
import { Search, Filter, Plus } from 'lucide-react';
import { Input } from '../components/Input';
const CATEGORIES = [
{
  id: 'all',
  label: 'All',
  icon: '☕'
},
{
  id: 'coffee',
  label: 'Coffee',
  icon: '🥤'
},
{
  id: 'tea',
  label: 'Tea',
  icon: '🍵'
},
{
  id: 'pastry',
  label: 'Pastry',
  icon: '🥐'
},
{
  id: 'food',
  label: 'Food',
  icon: '🥪'
}];

const PRODUCTS = [
{
  id: 1,
  name: 'Caramel Latte',
  category: 'coffee',
  price: '$4.50',
  image:
  'https://images.unsplash.com/photo-1593443320739-77f74952dabd?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  rating: 4.8
},
{
  id: 2,
  name: 'Matcha Frappe',
  category: 'tea',
  price: '$5.20',
  image:
  'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  rating: 4.9
},
{
  id: 3,
  name: 'Berry Croissant',
  category: 'pastry',
  price: '$3.80',
  image:
  'https://images.unsplash.com/photo-1555507036-ab1f4038808a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  rating: 4.7
},
{
  id: 4,
  name: 'Cappuccino',
  category: 'coffee',
  price: '$4.00',
  image:
  'https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  rating: 4.6
},
{
  id: 5,
  name: 'Avocado Toast',
  category: 'food',
  price: '$8.50',
  image:
  'https://images.unsplash.com/photo-1588137372308-15f75323ca8d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  rating: 4.5
},
{
  id: 6,
  name: 'Iced Americano',
  category: 'coffee',
  price: '$3.50',
  image:
  'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  rating: 4.4
}];

export function MenuScreen() {
  const [activeCategory, setActiveCategory] = useState('all');
  const filteredProducts =
  activeCategory === 'all' ?
  PRODUCTS :
  PRODUCTS.filter((p) => p.category === activeCategory);
  return (
    <div className="min-h-screen bg-cream pb-24">
      <div className="sticky top-0 bg-cream/95 backdrop-blur-sm z-20 pt-6 px-6 pb-2">
        <div className="flex items-center gap-4 mb-6">
          <Input
            placeholder="Search your favorites..."
            icon={<Search size={18} />}
            className="bg-white" />

          <Button variant="icon" className="flex-shrink-0">
            <Filter size={20} />
          </Button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
          {CATEGORIES.map((cat) =>
          <CategoryBadge
            key={cat.id}
            label={cat.label}
            icon={cat.icon}
            isActive={activeCategory === cat.id}
            onClick={() => setActiveCategory(cat.id)} />

          )}
        </div>
      </div>

      <main className="p-6">
        <motion.div layout className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          <AnimatePresence>
            {filteredProducts.map((product) =>
            <motion.div
              layout
              key={product.id}
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              exit={{
                opacity: 0,
                scale: 0.9
              }}
              transition={{
                duration: 0.2
              }}>

                <Card
                noPadding
                className="h-full flex flex-col overflow-hidden group">

                  <div className="relative h-32 overflow-hidden">
                    <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-softBrown flex items-center gap-1">
                      <span>★</span> {product.rating}
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-bold text-softBrown mb-1">
                      {product.name}
                    </h3>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="font-bold text-lg text-softBrown">
                        {product.price}
                      </span>
                      <motion.button
                      whileTap={{
                        scale: 0.8
                      }}
                      className="w-8 h-8 rounded-full bg-softBrown text-white flex items-center justify-center shadow-md">

                        <Plus size={16} />
                      </motion.button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>
    </div>);

}