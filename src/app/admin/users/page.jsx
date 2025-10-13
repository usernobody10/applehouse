'use client'

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "sonner"
import * as Dialog from "@radix-ui/react-dialog"
import Loading from "@/components/loading"
import { useSession } from "next-auth/react"

export default function UsersPage() {
  const { data: session } = useSession();
  const [usersData, setUsersData] = useState({})
  const [userToDelete, setUserToDelete] = useState(null)
  const [userToToggleAdmin, setUserToToggleAdmin] = useState(null)
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalStats, setTotalStats] = useState({
    total: 0,
    admins: 0,
    regular: 0,
    recent: 0
  });

  useEffect(() => {
    if (!session?.user?.email) return;
    
    setLoading(true)
    
    // Cargar usuarios paginados y estadísticas totales en paralelo
    Promise.all([
      getUsers(`page=${page}&excludeEmails=admin@gmail.com,${session.user.email}`),
      getUserStats()
    ])
      .then(([data, stats]) => {
        setUsersData(data)
        setTotalPages(data.totalPages);
        setTotalStats(stats);
      })
      .catch(() => toast.error("Error al cargar usuarios"))
      .finally(() => setLoading(false))
  }, [page, session?.user?.email])

  // Cargar solo estadísticas al inicio
  useEffect(() => {
    getUserStats()
      .then((stats) => setTotalStats(stats))
      .catch(() => {});
  }, [])

  const getUsers = async (query = "") => {
    const response = await fetch(`/api/users?${query}`);
    if (!response.ok) throw new Error('Error al obtener usuarios');
    return response.json();
  }

  const getUserStats = async () => {
    const response = await fetch('/api/users/stats');
    if (!response.ok) throw new Error('Error al obtener estadísticas');
    return response.json();
  }

  const deleteUser = async (id) => {
    const response = await fetch(`/api/users/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error al eliminar usuario');
    return response.json();
  }

  const updateUserAdmin = async (id, isAdmin) => {
    const response = await fetch(`/api/users/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ admin: isAdmin }),
    });
    if (!response.ok) throw new Error('Error al actualizar usuario');
    return response.json();
  }

  const handleDelete = (id) => {
    setUserToDelete(id)
  }

  const handleToggleAdmin = (id, isAdmin) => {
    const user = filteredUsers.find(u => u._id === id);
    setUserToToggleAdmin({ ...user, newAdminStatus: isAdmin });
  }

  const confirmToggleAdmin = () => {
    const { _id, newAdminStatus, username, email } = userToToggleAdmin;
    const userName = username || email?.split('@')[0] || 'Usuario';
    const action = newAdminStatus ? "promover a administrador" : "quitar permisos de administrador";
    
    toast.promise(updateUserAdmin(_id, newAdminStatus), {
      loading: `${newAdminStatus ? 'Promoviendo' : 'Removiendo permisos'}...`,
      success: () => {
        setUserToToggleAdmin(null);
        // Refrescar tanto la página actual como las estadísticas totales
        Promise.all([
          getUsers(`page=${page}&excludeEmails=admin@gmail.com,${session?.user?.email}`),
          getUserStats()
        ]).then(([data, stats]) => {
          setUsersData(data)
          setTotalPages(data.totalPages)
          setTotalStats(stats)
        })
        return `${userName} ${newAdminStatus ? 'promovido a administrador' : 'ya no es administrador'}`
      },
      error: `Error al ${action}`,
    })
  }

  const confirmDelete = () => {
    toast.promise(deleteUser(userToDelete), {
      loading: "Eliminando...",
      success: () => {
        setUserToDelete(null)
        // Refrescar tanto la página actual como las estadísticas totales
        Promise.all([
          getUsers(`page=${page}&excludeEmails=admin@gmail.com,${session?.user?.email}`),
          getUserStats()
        ]).then(([data, stats]) => {
          setUsersData(data)
          setTotalPages(data.totalPages)
          setTotalStats(stats)
        })
        return "Usuario eliminado con éxito"
      },
      error: "Error al eliminar el usuario",
    })
  }

  // Los usuarios ya vienen filtrados desde el backend
  const filteredUsers = usersData.users || [];

  // Las estadísticas ahora vienen del estado totalStats, no de la página actual
  const recentUsersOnPage = filteredUsers.filter(user => {
    const userDate = new Date(user.createdAt);
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    return userDate > weekAgo;
  }) || [];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="mt-14">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Usuarios</h1>
        <div className="flex gap-2">
          <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
            Usuarios visibles: {filteredUsers.length}
          </span>
          <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
            Total sistema: {totalStats.total}
          </span>
        </div>
      </div>

      {/* Estadísticas de usuarios */}
      {!loading && filteredUsers.length > 0 && (
        <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-blue-400 text-lg">👥</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">
                  Usuarios regulares
                </p>
                <p className="text-xl font-bold text-blue-900">
                  {totalStats.regular}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-purple-400 text-lg">👑</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-purple-800">
                  Administradores
                </p>
                <p className="text-xl font-bold text-purple-900">
                  {totalStats.admins}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-md">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-green-400 text-lg">✨</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">
                  Nuevos (7 días)
                </p>
                <p className="text-xl font-bold text-green-900">
                  {totalStats.recent}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <Table className="w-full">
        <TableHeader>
          <TableRow>
            <TableHead>Usuario</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead>Fecha de registro</TableHead>
            <TableHead>Favoritos</TableHead>
            <TableHead>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan="6">
                <Loading className="bg-transparent text-black h-[31.5rem]" />
              </TableCell>
            </TableRow>
          ) : (filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <TableRow key={user._id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium">
                        {(user.username || user.email)?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="font-medium">
                      {user.username || user.email?.split('@')[0]}
                    </span>
                  </div>
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                    user.admin 
                      ? 'bg-purple-100 text-purple-800 border border-purple-200' 
                      : 'bg-gray-100 text-gray-800 border border-gray-200'
                  }`}>
                    {user.admin ? '👑 Administrador' : '👤 Usuario'}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm">{formatDate(user.createdAt)}</span>
                    {recentUsersOnPage.includes(user) && (
                      <span className="text-xs text-green-600 font-medium">Nuevo</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-gray-600">
                    {user.favorites?.length || 0} productos
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    {!user.admin && (
                      <Button
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleToggleAdmin(user._id, true)}
                        className="text-purple-700 border-purple-300 hover:bg-purple-50"
                      >
                        👑 Hacer Admin
                      </Button>
                    )}
                    {user.admin && (
                      <Button
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleToggleAdmin(user._id, false)}
                        className="text-gray-700 border-gray-300 hover:bg-gray-50"
                      >
                        👤 Quitar Admin
                      </Button>
                    )}
                    <Button
                      variant="destructive" 
                      size="sm" 
                      onClick={() => handleDelete(user._id)}
                      disabled={user.admin}
                    >
                      Eliminar
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan="6" className="text-center font-bold h-24">
                No se encontraron usuarios
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="mt-8 flex items-center justify-center gap-2">
        {Array.from({ length: totalPages }).map((_, index) => (
          <Button 
            key={index} 
            onClick={() => setPage(index + 1)} 
            variant="outline" 
            size="sm" 
            className={`w-9 px-0 ${page === index + 1 ? "bg-primary text-primary-foreground" : ""}`}
          >
            {index + 1}
          </Button>
        ))}
      </div>

      {/* Modal de confirmación para eliminar */}
      <Dialog.Root open={userToDelete !== null} onOpenChange={() => setUserToDelete(null)}>
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-30" />
        <Dialog.Content className="fixed inset-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-lg w-80 h-max">
          <Dialog.Title className="text-xl font-semibold">
            ¿Estás seguro de que deseas eliminar este usuario?
          </Dialog.Title>
          <p className="text-sm text-gray-600 mt-2">
            Esta acción no se puede deshacer. Se eliminará toda la información del usuario.
          </p>
          <div className="flex space-x-4 mt-4">
            <Button variant="outline" onClick={() => setUserToDelete(null)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Confirmar
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Root>

      {/* Modal de confirmación para cambiar estado de administrador */}
      <Dialog.Root open={userToToggleAdmin !== null} onOpenChange={() => setUserToToggleAdmin(null)}>
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-30" />
        <Dialog.Content className="fixed inset-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-lg w-96 h-max">
          <Dialog.Title className="text-xl font-semibold">
            {userToToggleAdmin?.newAdminStatus ? '👑 Promover a Administrador' : '👤 Quitar Permisos de Admin'}
          </Dialog.Title>
          <p className="text-sm text-gray-600 mt-2">
            {userToToggleAdmin?.newAdminStatus 
              ? `¿Estás seguro de que deseas promover a "${userToToggleAdmin?.username || userToToggleAdmin?.email?.split('@')[0]}" como administrador? Tendrá acceso completo al panel de administración.`
              : `¿Estás seguro de que deseas quitar los permisos de administrador a "${userToToggleAdmin?.username || userToToggleAdmin?.email?.split('@')[0]}"? Ya no podrá acceder al panel de administración.`
            }
          </p>
          <div className="flex space-x-4 mt-6">
            <Button variant="outline" onClick={() => setUserToToggleAdmin(null)}>
              Cancelar
            </Button>
            <Button 
              variant={userToToggleAdmin?.newAdminStatus ? "default" : "secondary"} 
              onClick={confirmToggleAdmin}
              className={userToToggleAdmin?.newAdminStatus ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              {userToToggleAdmin?.newAdminStatus ? '👑 Promover' : '👤 Quitar Admin'}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  )
}