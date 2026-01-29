import { supabase } from '../config/supabaseClient.js';
import bcrypt from 'bcrypt';



export const createUser = async (req, res, next) => {
  try {
    const { name, email, password, age, role } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const { error } = await supabase.from('users').insert([
      {
        name,
        email,
        password: hashedPassword,
        age,
        role
      }
    ]);

    if (error) {
    
      if (error.code === '23505') {
        return res.status(409).json({
          message: 'Email already exists'
        });
      }
      throw error;
    }

    res.status(201).json({
      message: 'User created successfully'
    });
  } catch (err) {
    next(err);
  }
};


export const getAllUsers = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('id, name, email, age, role, created_at');

    if (error) throw error;

    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
};



export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('users')
      .select('id, name, email, age, role, created_at')
      .eq('id', id)
      .single();

    if (!data) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    if (error) throw error;

    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
};



export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('users')
      .update(req.body)
      .eq('id', id);

    if (error) throw error;

    res.status(200).json({
      message: 'User updated successfully'
    });
  } catch (err) {
    next(err);
  }
};



export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);

    if (error) throw error;

    res.status(200).json({
      message: 'User deleted successfully'
    });
  } catch (err) {
    next(err);
  }
};
