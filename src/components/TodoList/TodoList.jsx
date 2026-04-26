import { useState, useEffect } from "react";
import { Box, Container } from "@mui/material";
import axios from "axios";
import { Plus, Search } from "lucide-react";

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import TodoItem from "../TodoItem/TodoItem";
import AddModal from "../AddModal/AddModal";
import EditModal from "../editModal/editmodal";
import { BASE_URL } from "../../config/config";

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState(null);
  const [currentId, setCurrentId] = useState(null);
  const [search, setSearch] = useState("");

  async function getTodos() {
    try {
      const { data } = await axios.get(BASE_URL);
      setTodos(data.data || []);
    } catch (error) {
      console.error( error);
    }
  }

  async function postTodo() {
    const formData = new FormData();
    formData.append("Name", name);
    formData.append("Description", desc);
    if (file) formData.append("Images", file);

    try {
      await axios.post(BASE_URL, formData);
      setOpen(false);
      resetForm();
      getTodos();
    } catch (error) {
      console.error(error);
    }
  }

  const handleEditClick = (todo) => {
    setCurrentId(todo.id);
    setName(todo.name);
    setDesc(todo.description);
    setEditOpen(true);
  };

  async function updateTodo() {
    try {
      const payload = { name, description: desc, id: currentId };
      await axios.put(BASE_URL, payload, {
        headers: { 'Content-Type': 'application/json' }
      });
      setEditOpen(false);
      resetForm();
      getTodos();
    } catch (error) {
      console.error("Edit error:", error);
    }
  }

  async function deleteTodo(id) {
    try {
      await axios.delete(`${BASE_URL}?id=${id}`);
      getTodos();
    } catch (error) {
      console.error( error);
    }
  }

  const resetForm = () => {
    setName(""); setDesc(""); setFile(null); setCurrentId(null);
  };

  useEffect(() => { getTodos(); }, []);

  const filterData = todos.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container className="py-10 bg-[#0f0f0]">

      <div className="flex items-center max-w-[1400px] m-auto  justify-between mb-12 bg-[#111] p-4 rounded-3xl border border-[#1a1a1a]">
        <div className="relative flex-1 ">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#161616] border border-[#1f1f1f] rounded-2xl py-2 pl-10 pr-4 text-white focus:outline-none"
          />
        </div>
        <button
          onClick={() => { resetForm(); setOpen(true); }}
          className="ml-4 bg-[#d98a6a] text-black font-bold py-3 px-6 rounded-2xl flex items-center gap-2 transition-all hover:bg-[#c47a5b] shadow-[0_5px_20px_rgba(217,138,106,0.2)]"
        >
          <Plus size={20} /> Add Task
        </button>
      </div>

     <Box sx={{
  width: '100%',
  position: 'relative',
  padding: '40px 0', 
  '& .swiper': {
    overflow: 'hidden', 
    width: '100%',
    padding: '10px 10px 50px 10px', 
  },
  '& .swiper-slide': {
    height: 'auto',
    display: 'flex',
    justifyContent: 'center',
  },
  '& .swiper-pagination': {
    bottom: '0px !important', 
  },
  '& .swiper-pagination-bullet': {
    backgroundColor: '#d98a6a',
  }
}}>
        <Swiper
          modules={[Pagination, Autoplay, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          navigation={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          className="mySwiper"
        >
          {filterData && filterData.length > 0 ? (
            filterData.map((todo) => (
              <SwiperSlide key={todo.id}>
                <TodoItem
                  item={todo}
                  onDelete={() => deleteTodo(todo.id)}
                  onEdit={() => handleEditClick(todo)}
                />
              </SwiperSlide>
            ))
          ) : (
            <p>Ma'lumot yoft nashud...</p>
          )}
        </Swiper>
      </Box>

      <AddModal open={open} setOpen={setOpen} name={name} setName={setName} desc={desc} setDesc={setDesc} setFile={setFile} addUser={postTodo} />
      <EditModal open={editOpen} setOpen={setEditOpen} name={name} setName={setName} desc={desc} setDesc={setDesc} onEdit={updateTodo} />
    </Container>
  );
}